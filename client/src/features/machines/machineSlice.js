import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getMachines,
  getMachineDetails,
  updateMachineStatus,
} from "../../services/machineApi";

// GET /machines
export const fetchMachines = createAsyncThunk(
  "machines/fetchMachines",
  async (_, thunkAPI) => {
    try {
      const response = await getMachines();
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// GET /machines/:id
export const fetchMachineDetails = createAsyncThunk(
  "machines/fetchMachineDetails",
  async (machineId, thunkAPI) => {
    try {
      const response = await getMachineDetails(machineId);
      return response.data.data; // { success:true, data:{} }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// PATCH /machines/:id/status
export const acknowledgeFault = createAsyncThunk(
  "machines/acknowledgeFault",
  async (machineId, thunkAPI) => {
    try {
      const response = await updateMachineStatus(machineId, "idle");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  machines: [],
  selectedMachine: null,
  loading: true, // Changed to true initially
  error: null,
};

const machineSlice = createSlice({
  name: "machines",
  initialState,

  reducers: {
    clearSelectedMachine: (state) => {
      state.selectedMachine = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch all machines
      .addCase(fetchMachines.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMachines.fulfilled, (state, action) => {
        state.loading = false;
        state.machines = action.payload;
      })
      .addCase(fetchMachines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch one machine
      .addCase(fetchMachineDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMachineDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedMachine = action.payload;
      })
      .addCase(fetchMachineDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update machine status
      .addCase(acknowledgeFault.pending, (state) => {
        state.loading = true;
      })
      .addCase(acknowledgeFault.fulfilled, (state, action) => {
        state.loading = false;
        const updatedMachine = action.payload;

        // Update dashboard list
        const index = state.machines.findIndex(
          (machine) => machine.id === updatedMachine.id
        );
        if (index !== -1) {
          state.machines[index] = updatedMachine;
        }

        // Update modal
        state.selectedMachine = updatedMachine;
      })
      .addCase(acknowledgeFault.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedMachine } = machineSlice.actions;
export default machineSlice.reducer;
