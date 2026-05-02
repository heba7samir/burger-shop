import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosConfig } from "../../../gitignore/axios/axiosConfig";

const initialState = {
    productData: [],
    allCategories: [],
    productDetails: {},
    filterCategoryItems:[],
    isLoading: false,
    errors: null,
};
const getAllProducts = createAsyncThunk("get-all-products", async () => {
    try {
        const { data } = await axiosConfig({
            url: `products?populate=*`,
            // // url: `products?populate=IMAGE,categories`,
            // url: `populate[IMAGE]=*&populate[categories]=*`,
        });
        return data;
    } catch (error) {
        return error;
    }
});

// const getProductDetails = createAsyncThunk("product-details", async (slug) => {
//     try {
//         const { data } = await axiosConfig({
//             url: `products/${slug}?populate=*`,
//         });
//         return data;
//     } catch (error) {
//         return error;
//     }
// });
// , { rejectWithValue }
const getProductDetails = createAsyncThunk("product-details", async (slug, { rejectWithValue }) => {
    try {
        const { data } = await axiosConfig({
            // url: `products?filters[slug][$eq]=${slug}&populate=*`,
            // url: `products?${slug}?populate=*`,
            url: `products?filters[slug][$eq]=${slug}&populate=*`,
        });
        return data.data[0];
    } catch (error) {
        return rejectWithValue(error.message);
    }
});
const getAllCategories = createAsyncThunk("all-categories", async () => {
    try {
        const { data } = await axiosConfig({
            // url: `categories?populate=*`,
            url: `categories?populate[products][populate]=IMAGE`,
        });
        return data;
    } catch (error) {
        return error;
    }
});
const filterCategory = createAsyncThunk("categories/filter", async (title, { rejectWithValue }) => {
    try {
        const { data } = await axiosConfig.get(
            // url: `categories?filters[title]=${titleCategory}&populate[products][populate][0]=image`,
            // url: `categories?filters[title]=${titleCategory}&populate[products][populate]=IMAGE`,

            // url: `categories?filters[title][$eq]=${title}&populate[products][populate]=IMAGE`,
            `categories?filters[title][$eq]=${title}&populate[products][populate]=IMAGE`
        );
        return data;
    } catch (error) {
        return error;
    }
});
const getMostSelling = createAsyncThunk("most-selling", async (_, { rejectWithValue }) => {
    try {
        const { data } = await axiosConfig.get("/products?filters[MOST_SELLING][$eq]=true&populate=*");
        return data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

const getAllProductSlice = createSlice({
    name: "getAllProducts",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getAllProducts.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getAllProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.productData = action.payload.data;
        });
        builder.addCase(getAllProducts.rejected, (state, action) => {
            state.isLoading = false;
            state.erros = action.payload;
           
        });
        // builder.addCase(getProductDetails.pending, (state, action) => {
        //     state.isLoading = true;
           
        // });
        //  builder.addCase(getProductDetails.fulfilled, (state, action) => {
        //      state.isLoading = false;
        //      state.productDetails = action.payload.data;
        //  });
        //  builder.addCase(getProductDetails.rejected, (state, action) => {
        //      state.isLoading = false;
        //      state.erros = action.payload;
        //  });
         builder.addCase(getProductDetails.pending, (state) => {
             state.isLoading = true;
         });

         builder.addCase(getProductDetails.fulfilled, (state, action) => {
             state.isLoading = false;
             state.productDetails = action.payload;
         });

         builder.addCase(getProductDetails.rejected, (state, action) => {
             state.isLoading = false;
             state.errors = action.payload;
         });
        builder.addCase(getAllCategories.pending, (state, action) => {
             state.isLoading = true;
         });

        builder.addCase(getAllCategories.fulfilled, (state, action) => {
            state.allCategories = action.payload;
        });
        builder.addCase(getAllCategories.rejected, (state, action) => {
            state.isLoading = false;
            state.errors = action.payload;
        });

        builder.addCase(filterCategory.fulfilled, (state, action) => {
            state.filterCategoryItems = action.payload.data;
        });
        builder.addCase(getMostSelling.fulfilled, (state, action) => {
            state.productData = action.payload.data;
        });
    },
});
const getAllProductsReducer = getAllProductSlice.reducer;

export { getAllProducts, getAllProductsReducer, getProductDetails, getAllCategories, filterCategory,getMostSelling };
