import { Provider } from "react-redux";
import "@styles/globals.css";
import { Layout } from "@/client/components/Layout";
import { wrapper } from "@/client/store/index";
import { ContainerContext } from "@/client/di/ContainerContext";
import { clientContainer } from "@/client/di/ClientContainer";

export default function App({ Component, pageProps }) {
  const { store, props } = wrapper.useWrappedStore({ pageProps });

  return (
    <ContainerContext.Provider value={clientContainer}>
      <Provider store={store}>
        <Layout>
          <Component {...props.pageProps} />
        </Layout>
      </Provider>
    </ContainerContext.Provider>
  );
}
