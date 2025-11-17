import React from "react";
import { Outlet } from "react-router";
import ChatBox from "../components/ChatBox";

function RootLayout({ chatBox = true }) {
  return (
    <>
      <Outlet />
      {chatBox && <ChatBox />}
    </>
  );
}

export default RootLayout;
