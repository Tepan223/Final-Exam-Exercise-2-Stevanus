import "./globals.css";
import "antd/dist/reset.css";
import { Layout } from "antd";
import AppContextProvider from "./providers/AppContextProvider";
import Sidebar from "./components/Sidebar";

export const metadata = {
  title: "Books App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppContextProvider>
          <Layout>
            <Sidebar />
            <Layout>
              {children}
            </Layout>
          </Layout>
        </AppContextProvider>
      </body>
    </html>
  );
}
