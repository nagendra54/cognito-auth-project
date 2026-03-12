const cdk = require("aws-cdk-lib");
const { Construct } = require("constructs");

const cognito = require("aws-cdk-lib/aws-cognito");

class CognitoStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    /*
    -------------------------
    COGNITO USER POOL
    -------------------------
    */

    const userPool = new cognito.UserPool(this, "AuthUserPool", {
      selfSignUpEnabled: true,
      signInAliases: {
        email: true,
      },
      autoVerify: {
        email: true,
      },
      passwordPolicy: {
        minLength: 8,
        requireDigits: true,
        requireLowercase: true,
        requireUppercase: false,
        requireSymbols: false,
      },
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    /*
    -------------------------
    APP CLIENT
    -------------------------
    */

    const userPoolClient = new cognito.UserPoolClient(this, "AuthClient", {
      userPool,
      authFlows: {
        userPassword: true,
        userSrp: true,
      },
      generateSecret: false,
    });

    /*
    -------------------------
    OUTPUT VALUES
    -------------------------
    */

    new cdk.CfnOutput(this, "UserPoolId", {
      value: userPool.userPoolId,
    });

    new cdk.CfnOutput(this, "UserPoolClientId", {
      value: userPoolClient.userPoolClientId,
    });
  }
}

module.exports = { CognitoStack };