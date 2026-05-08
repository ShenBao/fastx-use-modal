/**
 * 使用方式
 *
 * （1）定义弹窗
 * const modal = useModal(TestModal)
 * const modal = useModal(TestModal, {
 *   onOk () {},
 *   onCancel () {},
 *   onClose () {},
 * })
 *
 * （2）使用弹窗
 * modal.open()
 * modal.open().then()
 * modal.open({}, {
 *   onOk () {},
 *   onCancel () {},
 *   onClose () {},
 * }).then()
 */
import { useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import RenderModal from "./RenderModal";
import AntdContextBridge, {
  ConfigContext,
  DesignTokenContext,
} from "./AntdContextBridge";

import type {
  CloseConfig,
  ModalCallbackOptions,
  ModalFc,
  ModalInstance,
  ModalResultType,
  OpenConfig,
} from "./types";

const useModal = <Params = unknown, CloseData = unknown>(
  FC: ModalFc<Params, CloseData>,
  options?: ModalCallbackOptions<CloseData>,
): ModalResultType<Params, CloseData> => {
  const configContext = useContext(ConfigContext);
  const designTokenContext = useContext(DesignTokenContext);
  const antdContextValue = useMemo(
    () => ({
      config: configContext,
      designToken: designTokenContext,
    }),
    [configContext, designTokenContext],
  );
  // 当前是否已打开弹窗（避免同时多次调用open()）
  const isOpening = useRef(false);
  const rootRef = useRef<Root | undefined>(undefined);
  // 卸载函数
  const unmountRef = useRef<(() => void) | undefined>(undefined);
  // 弹窗实例
  const modalIns = useRef<ModalInstance<Params, CloseData> | undefined>(
    undefined,
  );
  // useModal实时options
  const modalPromiseRef = useRef<
    Promise<ModalInstance<Params, CloseData>> | undefined
  >(undefined);
  const optionsRef = useRef<ModalCallbackOptions<CloseData> | undefined>(
    undefined,
  );
  const openConfigRef = useRef<OpenConfig<CloseData> | undefined>(undefined);
  const closeConfigRef = useRef<CloseConfig<CloseData> | undefined>(undefined);

  const destroyModal = useCallback(() => {
    const unmount = unmountRef.current;

    unmountRef.current = undefined;
    modalIns.current = undefined;
    modalPromiseRef.current = undefined;

    if (unmount) {
      setTimeout(unmount, 0);
    }
  }, []);

  optionsRef.current = options;

  const settleOpen = useCallback((data?: CloseData) => {
    const config = openConfigRef.current;

    if (!config || config.settled) {
      return;
    }

    config.settled = true;
    config.resolve(data);
  }, []);

  const handleOk = useCallback(
    (data?: CloseData) => {
      const openConfig = openConfigRef.current;

      settleOpen(data);
      openConfig?.options?.onOk?.(data);
      optionsRef.current?.onOk?.(data);
    },
    [settleOpen],
  );

  const handleCancel = useCallback((data?: CloseData) => {
    openConfigRef.current?.options?.onCancel?.(data);
    optionsRef.current?.onCancel?.(data);
  }, []);

  const handleClose = useCallback(
    (data?: CloseData, isOk?: boolean) => {
      const openConfig = openConfigRef.current;

      if (!openConfig?.settled) {
        settleOpen(data);
      }

      closeConfigRef.current?.resolve(data);
      openConfig?.options?.onClose?.(data, isOk);
      optionsRef.current?.onClose?.(data, isOk);
      openConfigRef.current = undefined;
      closeConfigRef.current = undefined;
      isOpening.current = false;
    },
    [settleOpen],
  );

  const renderModal = useCallback(
    (app: Root, resolve?: (ins: ModalInstance<Params, CloseData>) => void) => {
      app.render(
        <AntdContextBridge value={antdContextValue}>
          <RenderModal<Params, CloseData>
            FC={FC}
            getInstance={(ins) => {
              modalIns.current = ins;
              resolve?.(ins);
            }}
            onOk={handleOk}
            onCancel={handleCancel}
            onClose={handleClose}
            onAfterClose={destroyModal}
          />
        </AntdContextBridge>,
      );
    },
    [
      FC,
      antdContextValue,
      destroyModal,
      handleCancel,
      handleClose,
      handleOk,
    ],
  );

  const ensureModalInstance = useCallback(() => {
    if (modalIns.current) {
      return Promise.resolve(modalIns.current);
    }

    if (modalPromiseRef.current) {
      return modalPromiseRef.current;
    }

    modalPromiseRef.current = new Promise<ModalInstance<Params, CloseData>>(
      (resolve) => {
        const div = document.createElement("div");
        const app = createRoot(div);

        rootRef.current = app;
        document.body.appendChild(div);
        unmountRef.current = () => {
          app.unmount();
          div.remove();
          rootRef.current = undefined;
          modalIns.current = undefined;
          modalPromiseRef.current = undefined;
        };

        renderModal(app, resolve);
      },
    );

    return modalPromiseRef.current;
  }, [renderModal]);

  useEffect(() => {
    const app = rootRef.current;

    if (app) {
      renderModal(app);
    }
  }, [renderModal]);

  /**
   * 打开弹窗
   * @param params 弹窗组件 props 类型的 params
   * @param options 弹窗组件回调函数 options
   */
  const openModal = useCallback(
    async (params?: Params, options?: ModalCallbackOptions<CloseData>) => {
      if (isOpening.current) {
        return undefined;
      }

      isOpening.current = true;

      try {
        const instance = await ensureModalInstance();

        return await new Promise<CloseData | undefined>((resolve) => {
          openConfigRef.current = {
            options,
            resolve,
            settled: false,
          };
          instance.open(params);
        });
      } catch (error) {
        isOpening.current = false;
        openConfigRef.current = undefined;
        throw error;
      }
    },
    [ensureModalInstance],
  );

  /**
   * 关闭弹窗
   * @param data 关闭时返回的数据
   */
  const closeModal = useCallback(async (data?: CloseData) => {
    const instance = modalIns.current;

    if (!instance || !isOpening.current) {
      return undefined;
    }

    return await new Promise<CloseData | undefined>((resolve) => {
      closeConfigRef.current = { resolve };
      instance.close(data);
    });
  }, []);

  // 卸载时清理
  useEffect(() => {
    return () => {
      destroyModal();
      openConfigRef.current = undefined;
      closeConfigRef.current = undefined;
      isOpening.current = false;
    };
  }, [destroyModal]);

  return useMemo(
    () => ({
      open: openModal,
      close: closeModal,
    }),
    [closeModal, openModal],
  );
};

export default useModal;
