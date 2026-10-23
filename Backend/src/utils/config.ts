import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, "../../.env") });


function requireEnvVar(name: string): string {
    const envVar = process.env[name];
    if (!envVar) {
        throw new Error(`Environment variable ${name} is required but not set.`);
    }
    return envVar;
}

export const config = { 
    regionCode: requireEnvVar("REGION_CODE"),
    jwtExpiresIn: requireEnvVar("JWT_EXPIRES_IN"),
    jwtSecret: requireEnvVar("JWT_SECRET_STRING")
} as const; 