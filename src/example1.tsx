/**
 * 基本使用
 */
import { Button, App } from "antd";
import { TestModal } from "./components/TestModal";
import { useModal } from "./hooks/useModal";

export default function Example1Basic() {
  const { message } = App.useApp();

  const modal = useModal(TestModal);

  return (
    <div className="demo-section">
      <Button
        type="primary"
        onClick={async () => {
          const value = await modal.open();
          message.success(`ok:${value}`);
        }}
      >
        打开弹窗
      </Button>
    </div>
  );
}
