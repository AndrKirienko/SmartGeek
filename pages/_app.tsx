import { Provider } from "react-redux";
import "@styles/globals.css";
import { Layout } from "@/client/components/Layout";
import { wrapper } from "@/client/store/index";

export default function App({ Component, pageProps }) {
  const { store, props } = wrapper.useWrappedStore({ pageProps });

  return (
    <Provider store={store}>
      <Layout>
        <Component {...props.pageProps} />
      </Layout>
    </Provider>
  );
}
