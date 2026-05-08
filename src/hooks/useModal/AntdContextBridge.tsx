import { type ContextType, type ReactNode } from "react";
import { ConfigProvider, theme } from "antd";

export const ConfigContext = ConfigProvider.ConfigContext;
export const DesignTokenContext = theme._internalContext;

type AntdContextValue = {
  config: ContextType<typeof ConfigContext>;
  designToken: ContextType<typeof DesignTokenContext>;
};

type AntdContextBridgeProps = {
  children: ReactNode;
  value: AntdContextValue;
};

const AntdContextBridge = ({ value, children }: AntdContextBridgeProps) => {
  return (
    <ConfigContext.Provider value={value.config}>
      <DesignTokenContext.Provider value={value.designToken}>
        {children}
      </DesignTokenContext.Provider>
    </ConfigContext.Provider>
  );
};

export default AntdContextBridge;
