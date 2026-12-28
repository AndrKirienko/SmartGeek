import { Provider } from "react-redux";
import "@styles/globals.css";
import { clientContainer, ContainerContext } from "@/client/di/ClientContainer";
import { wrapper } from "@/client/store/index";
import { Layout } from "@/client/components/Layout";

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
