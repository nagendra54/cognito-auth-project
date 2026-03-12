const AWS = require("../config/awsConfig");

const cognito = new AWS.CognitoIdentityServiceProvider();

const signup = async (email, password) => {
  const params = {
    ClientId: process.env.COGNITO_CLIENT_ID,
    Username: email,
    Password: password,
    UserAttributes: [
      {
        Name: "email",
        Value: email,
      },
    ],
  };

  return cognito.signUp(params).promise();
};

const confirmSignup = async (email, code) => {
  const params = {
    ClientId: process.env.COGNITO_CLIENT_ID,
    Username: email,
    ConfirmationCode: code,
  };

  return cognito.confirmSignUp(params).promise();
};
exports.forgotPassword = async (req, res) => {
  try {

    const { email } = req.body;

    const result = await cognitoService.forgotPassword(email);

    res.json({
      message: "OTP sent to email",
      result
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};


exports.resetPassword = async (req, res) => {
  try {

    const { email, code, newPassword } = req.body;

    const result = await cognitoService.resetPassword(email, code, newPassword);

    res.json({
      message: "Password reset successful",
      result
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};

const login = async (email, password) => {
  const params = {
    AuthFlow: "USER_PASSWORD_AUTH",
    ClientId: process.env.COGNITO_CLIENT_ID,
    AuthParameters: {
      USERNAME: email,
      PASSWORD: password,
    },
  };

  return cognito.initiateAuth(params).promise();
};

module.exports = {
  signup,
  confirmSignup,
  login,
};