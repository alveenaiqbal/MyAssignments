
// redux/actions/authActions.js

export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';

// Example async login action creator using redux-thunk
export const loginUser = ({ email, password }) => {
  return async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });

    try {
      // Simulate API call to login
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // For demo, accept a fixed email/password
      if (email === 'test@example.com' && password === 'password123') {
        dispatch({ type: LOGIN_SUCCESS, payload: { email } });
        return Promise.resolve();
      } else {
        dispatch({ type: LOGIN_FAILURE, error: 'Invalid credentials' });
        return Promise.reject('Invalid credentials');
      }
    } catch (error) {
      dispatch({ type: LOGIN_FAILURE, error: error.message || 'Login failed' });
      return Promise.reject(error);
    }
  };
};
