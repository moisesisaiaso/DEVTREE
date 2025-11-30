import colors from "colors";
import app from "./server.ts";
import connectDB from "./utils/connection.ts";

const PORT = process.env.PORT || 8080;

(async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(colors.cyan.bold(`Server running in to port: ${PORT}`));
            console.log(colors.blue.underline(`localhost:${PORT}`));
        });
    } catch (error) {
        console.log(console.dir(error));
        console.log(colors.bgRed.white.bold("failed connection to the DB"));
        process.exit(1);
    }
})();
