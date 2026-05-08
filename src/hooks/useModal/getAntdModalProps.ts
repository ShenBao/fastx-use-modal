import type { ModalProps } from "antd";
import type { ModalFcProps } from "./types";

type AntdModalProps = Pick<
  ModalProps,
  "afterClose" | "centered" | "onCancel" | "onOk" | "open"
>;

const getAntdModalProps = <Params = unknown, CloseData = unknown>({
  open,
  onCancel,
  onOk,
  afterClose,
}: ModalFcProps<Params, CloseData>): AntdModalProps => {
  return {
    centered: true,
    open,
    onCancel: () => onCancel?.(),
    onOk: () => onOk?.(),
    afterClose,
  };
};

export default getAntdModalProps;
