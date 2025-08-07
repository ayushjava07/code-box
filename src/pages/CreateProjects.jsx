import React from "react";
import { Button, ConfigProvider, Flex, Layout } from "antd";
import { AimOutlined, TrophyTwoTone, WarningFilled } from "@ant-design/icons";

import { useCreateProject } from "../hooks/apis/mutations/useCreatePrjects";
import Sider from "antd/es/layout/Sider";

function CreateProjects() {
  const { Header, Footer, Content } = Layout;
  const headerStyle = {
    textAlign: "center",
    color: "#fff",
    height: 64,
    paddingInline: 48,
    lineHeight: "64px",
    backgroundColor: "#4096ff",
  };
  const contentStyle = {
    textAlign: "center",
    minHeight: 120,
    lineHeight: "120px",
    color: "#fff",
    backgroundColor: "#0958d9",
  };
  const footerStyle = {
    textAlign: "center",
    color: "#fff",
    backgroundColor: "#4096ff",
  };
  const siderStyle = {
  textAlign: 'center',
  lineHeight: '120px',
  color: '#fff',
  backgroundColor: '#1677ff',
};
  const layoutStyle = {
    borderRadius: 8,
    overflow: "hidden",
    width: "calc(50% - 8px)",
    maxWidth: "calc(50% - 8px)",
  };
  const { createProjectMutation } = useCreateProject();
  async function handleCreateProject() {
    console.log("gonna trigger api");
    try {
      await createProjectMutation();
      console.log("now we should redirect to editor");
    } catch (error) {
      console.log("error while creating projects", error);
    }
  }
  return(
    <div style={{width:"100vw",margin:"auto 0"} }>
      <Flex gap="middle" wrap>
    <Layout style={layoutStyle}>
      <Header style={headerStyle}>Header</Header>
      <Content style={contentStyle}>
        <div>
            <h1> create projects</h1>

            <Button
              type="primary"
              variant="solid"
              color="gold"
              icon={
                <WarningFilled height="1em" spin="true" color="#ff0202ff" />
              }
              iconPosition="end"
              onClick={() => handleCreateProject()}
            >
              <h4>create playground</h4>
            </Button>
          </div>
      </Content>
      <Footer style={footerStyle}>Footer</Footer>
    </Layout>
  </Flex>
    </div>
    

  );
}

export default CreateProjects;
