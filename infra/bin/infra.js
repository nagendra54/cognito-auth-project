#!/usr/bin/env node

const cdk = require("aws-cdk-lib");
const { CognitoStack } = require("../lib/cognito-stack");

const app = new cdk.App();

new CognitoStack(app, "CognitoStack");