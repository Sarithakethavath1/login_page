const express = require("express");
const swaggerUi = require("swagger-ui-express");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Login API
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        res.json({
            success: true,
            message: "Login Successful"
        });
    } else {
        res.json({
            success: false,
            message: "Invalid Credentials"
        });
    }
});

// Swagger Documentation
const swaggerDocument = {
    openapi: "3.0.0",
    info: {
        title: "Login API",
        version: "1.0.0",
        description: "Basic Login API using Express"
    },
    paths: {
        "/login": {
            post: {
                summary: "Login User",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    username: {
                                        type: "string",
                                        example: "admin"
                                    },
                                    password: {
                                        type: "string",
                                        example: "1234"
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Login Successful or Invalid Credentials"
                    }
                }
            }
        }
    }
};

// Swagger Route
app.use(
    "/swagger",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Render Deployment Port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});