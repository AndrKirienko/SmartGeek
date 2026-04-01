import { call, fork, put, take } from "redux-saga/effects";
import { xRead } from "@utils/xFetch";
import { RootState } from "@store/index";
import { action } from "@store/actions";

const initialState = {
  list: [] as any[],
  loading: false,
  error: null as string | null,
  code: null as string | null,
  message: null as string | null,
};

export function categoriesReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    // READ
    case CATEGORIES_READ_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };

    case CATEGORIES_READ_FULFILLED:
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    case CATEGORIES_READ_REJECTED:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };
    default:
      return state;
  }
}

function* sagaReadCategories() {
  while (true) {
    yield take(CATEGORIES_READ_PENDING);
    try {
      const result = yield call(xRead, "/api/categories");
      yield put(actionReadCategoriesFulfilled(result));
    } catch (error: any) {
      yield put(actionReadCategoriesRejected(error));
    }
  }
}

export const categoriesSagas = [fork(sagaReadCategories)];

//------READ------
export const CATEGORIES_READ_PENDING = "CATEGORIES_READ_PENDING";
export const CATEGORIES_READ_FULFILLED = "CATEGORIES_READ_FULFILLED";
export const CATEGORIES_READ_REJECTED = "CATEGORIES_READ_REJECTED";

export const actionReadCategoriesPending = (payload?: any) =>
  action(CATEGORIES_READ_PENDING, payload);
export const actionReadCategoriesFulfilled = (payload?: any) =>
  action(CATEGORIES_READ_FULFILLED, payload);
export const actionReadCategoriesRejected = (error: any) =>
  action(CATEGORIES_READ_REJECTED, error);

export const selectCategoriesList = (state: RootState) => state.categories.list;
export const selectCategoriesLoading = (state: RootState) =>
  state.categories.loading;
export const selectCategoriesError = (state: RootState) =>
  state.categories.error;
export const selectCategoriesCode = (state: RootState) => state.categories.code;
export const selectCategoriesMessage = (state: RootState) =>
  state.categories.message;
