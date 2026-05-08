import { useState } from "react";
import { Input, Modal } from "antd";
import type { ModalFcProps } from "../../hooks/useModal";

type Params = {
  name: string;
};

type CloseData = string;

export function TestModal({
  open,
  params,
  onCancel,
  onOk,
  afterClose,
}: ModalFcProps<Params, CloseData>) {
  const [value, setValue] = useState(params?.name);

  return (
    <Modal
      open={open}
      title="标题"
      onCancel={() => onCancel?.()}
      onOk={() => onOk?.("我是返回数据")}
      afterClose={afterClose}
    >
      一段文字 {params?.name}
      <hr />
      <Input defaultValue={params?.name} />
      <hr />
      <Input value={value} onChange={(e) => setValue(e.target.value)} />
    </Modal>
  );
}
