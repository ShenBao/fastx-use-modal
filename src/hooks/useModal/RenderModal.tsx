import { useCallback, useEffect, useRef, useState } from "react";
import type { ModalFc, ModalInstance } from "./types";

type RenderModalProps<Params, CloseData> = {
  FC: ModalFc<Params, CloseData>;
  getInstance: (ins: ModalInstance<Params, CloseData>) => void;
  onOk?: (data?: CloseData) => void;
  onCancel?: (data?: CloseData) => void;
  onClose?: (data?: CloseData, isOk?: boolean) => void;
  onAfterClose?: () => void;
};

const RenderModal = <Params = unknown, CloseData = unknown>({
  FC,
  getInstance,
  onOk,
  onCancel,
  onClose,
  onAfterClose,
}: RenderModalProps<Params, CloseData>) => {
  const openRef = useRef(false);
  const [openState, setOpenState] = useState(false);
  const [isRender, setIsRender] = useState(false);
  const [params, setParams] = useState<Params>();

  const open = useCallback((nextParams?: Params) => {
    if (openRef.current) {
      console.warn("modal has been already open.");
      return;
    }

    openRef.current = true;
    setParams(nextParams);
    setIsRender(true);
    setOpenState(true);
  }, []);

  const close = useCallback(
    (data?: CloseData, isOk?: boolean) => {
      if (!openRef.current) {
        console.warn("modal has been already closed.");
        return;
      }

      openRef.current = false;
      setOpenState(false);
      onClose?.(data, isOk);
    },
    [onClose],
  );

  const handleAfterClose = useCallback(() => {
    if (!openRef.current) {
      setIsRender(false);
      setParams(undefined);
      onAfterClose?.();
    }
  }, [onAfterClose]);

  const handleOk = useCallback(
    (data?: CloseData) => {
      onOk?.(data);
      close(data, true);
    },
    [close, onOk],
  );

  const handleCancel = useCallback(
    (data?: CloseData) => {
      onCancel?.(data);
      close(data, false);
    },
    [close, onCancel],
  );

  useEffect(() => {
    getInstance({ open, close });
  }, [close, getInstance, open]);

  if (!isRender) {
    return null;
  }

  return (
    <FC
      params={params}
      open={openState}
      afterClose={handleAfterClose}
      onOk={handleOk}
      onCancel={handleCancel}
    />
  );
};

export default RenderModal;
