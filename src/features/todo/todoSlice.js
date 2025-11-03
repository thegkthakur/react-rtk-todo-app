import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list:[]
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      console.log(state, action)
      state.list.push({id:Date.now(), text: action.payload})
    },
    removeTodo: (state,action) => {
      state.list = state.list.filter((todo) => todo.id !== action.payload )
    },
    editTodo: (state, action) => {
      const { id, newText } = action.payload;
      const todo = state.list.find(todo => todo.id === id)
      if (todo) {
        todo.text = newText
      }
    }, 
    toggleComplete: (state, action) => {
      const todo = state.list.find(todo => todo.id === action.payload);
      if(todo) todo.completed = !todo.completed
    }
  }
})

export const { addTodo, removeTodo, editTodo, toggleComplete } = todoSlice.actions;
export default todoSlice.reducer;
