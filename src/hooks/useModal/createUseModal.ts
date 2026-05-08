import useModal from "./useModal";
import type { ModalCallbackOptions, ModalFc, ModalResultType } from "./types";

export type UseModalHook<Params, CloseData = unknown> = (
  options?: ModalCallbackOptions<CloseData>,
) => ModalResultType<Params, CloseData>;

const createUseModal = <Params = unknown, CloseData = unknown>(
  FC: ModalFc<Params, CloseData>,
): UseModalHook<Params, CloseData> => {
  return function (
    options?: ModalCallbackOptions<CloseData>,
  ): ModalResultType<Params, CloseData> {
    return useModal(FC, options);
  };
};

export default createUseModal;
