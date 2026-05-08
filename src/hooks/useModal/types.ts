import { type ComponentType } from "react";

export type ModalInstance<Params = unknown, CloseData = unknown> = {
  open: (params?: Params) => void;
  close: (data?: CloseData, isOk?: boolean) => void;
};

export type ModalResultType<Params = unknown, CloseData = unknown> = {
  open: (
    params?: Params,
    options?: ModalCallbackOptions<CloseData>,
  ) => Promise<CloseData | undefined>;
  close: (data?: CloseData) => Promise<CloseData | undefined>;
};

// 弹窗组件 props 类型
export type ModalFcProps<Params = unknown, CloseData = unknown> = {
  open?: boolean;
  afterClose?: () => void;
  onCancel?: (data?: CloseData) => void;
  onOk?: (data?: CloseData) => void;
  params?: Params;
};

// 弹窗组件 FC
export type ModalFc<Params = unknown, CloseData = unknown> = ComponentType<
  ModalFcProps<Params, CloseData>
>;

// 弹窗组件回调函数 options
// （执行顺序：promise > open.config > options）
export type ModalCallbackOptions<CloseData = unknown> = {
  onOk?: (data?: CloseData) => void;
  onCancel?: (data?: CloseData) => void;
  onClose?: (data?: CloseData, isOk?: boolean) => void;
};

export type OpenConfig<CloseData> = {
  options?: ModalCallbackOptions<CloseData>;
  resolve: (data: CloseData | undefined) => void;
  settled: boolean;
};

export type CloseConfig<CloseData> = {
  resolve: (data: CloseData | undefined) => void;
};
