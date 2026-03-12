import {
  CognitoIdentityProviderClient,
  SignUpCommand,
  InitiateAuthCommand,
  ForgotPasswordCommand,
  ConfirmForgotPasswordCommand
} from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({
  region: "ap-south-1"
});

const CLIENT_ID ="4773bh2p5lra8qalk0of8n1096";
console.log("CLIENT_ID:", CLIENT_ID);


// SIGNUP
export const signup = async (req, res) => {

  const { email, password } = req.body;

  try {

    const command = new SignUpCommand({
      ClientId: CLIENT_ID,
      Username: email,
      Password: password
    });

    const response = await client.send(command);

    res.json({
      message: "Signup successful. OTP sent.",
      response
    });

  } catch (error) {

    console.log(error);

    res.status(400).json({
      error: error.name,
      message: error.message
    });

  }

};



// LOGIN
export const login = async (req, res) => {

  const { email, password } = req.body;

  try {

    const command = new InitiateAuthCommand({

      AuthFlow: "USER_PASSWORD_AUTH",

      ClientId: CLIENT_ID,

      AuthParameters: {
        USERNAME: email,
        PASSWORD: password
      }

    });

    const response = await client.send(command);

    res.json({
      message: "Login successful",
      tokens: response.AuthenticationResult
    });

  } catch (error) {

  console.log("COGNITO ERROR:", error);

  res.status(400).json({
    error: error.name,
    message: error.message
  });

}

};



// FORGOT PASSWORD (SEND OTP)
export const forgotPassword = async (req, res) => {

  const { email } = req.body;

  try {

    const command = new ForgotPasswordCommand({
      ClientId: CLIENT_ID,
      Username: email
    });

    await client.send(command);

    res.json({
      message: "OTP sent to email"
    });

  } catch (error) {

    console.log(error);

    res.status(400).json({
      error: error.name,
      message: error.message
    });

  }

};



// RESET PASSWORD
export const resetPassword = async (req, res) => {

  const { email, otp, newPassword } = req.body;

  try {

    const command = new ConfirmForgotPasswordCommand({

      ClientId: CLIENT_ID,

      Username: email,

      ConfirmationCode: otp,

      Password: newPassword

    });

    await client.send(command);

    res.json({
      message: "Password reset successful"
    });

  } catch (error) {

    console.log(error);

    res.status(400).json({
      error: error.name,
      message: error.message
    });

  }

};