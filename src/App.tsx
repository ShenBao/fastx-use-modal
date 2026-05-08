import { useEffect, useState } from "react";
import { App as AntdApp, ConfigProvider } from "antd";
import Example1Basic from "./example1";
import Example2Basic from "./example2";

const defaultColorPrimary = "#00b96b";

function App() {

  const [colorPrimary, setColorPrimary] = useState(defaultColorPrimary);
  

  useEffect(() => {
    setTimeout(() => {
      // 橘黄色
      setColorPrimary("#ffad4f");
    }, 10000);
  }, []);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary,
          colorLink: colorPrimary,
        },
      }}
    >
      <AntdApp className="demo-app">
        <Example1Basic />
        <Example2Basic />
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
