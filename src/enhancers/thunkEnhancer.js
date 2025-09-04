export const thunkEnhancer = ({getState, dispatch})=> next=> action=> { //   high ordered function
   if(typeof action === 'function'){
       return action(dispatch, getState);
   }
   return next(action);
}