import { call } from "redux-saga/effects";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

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
    case "READ_CATEGORY_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };

    case "READ_CATEGORY_RESULT":
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };

    case "READ_CATEGORY_ERROR":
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

class Category extends BaseEntity {
  @action()
  *read(_payload: void) {
    yield call(this.xRead, "/api/categories");
  }
}

export const category = new Category() as any;

export const selectCategoriesList = (state: RootState) => state.categories.list;
export const selectCategoriesLoading = (state: RootState) =>
  state.categories.loading;
export const selectCategoriesError = (state: RootState) =>
  state.categories.error;
export const selectCategoriesCode = (state: RootState) => state.categories.code;
export const selectCategoriesMessage = (state: RootState) =>
  state.categories.message;
