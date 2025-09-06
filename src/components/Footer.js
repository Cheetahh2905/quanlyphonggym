import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: "#1976d2",
                color: "white",
                padding: "16px",
                textAlign: "center",
                position: "fixed",
                bottom: 0,
                left: 0,
                width: "100%",
                boxShadow: "0 -1px 4px rgba(0,0,0,0.2)",
                zIndex: 1000,
            }}
        >
            <Typography variant="body2">
                © {new Date().getFullYear()} Gym Member Manager. All rights reserved.
            </Typography>
            <Typography variant="body2">
                Developed by{" "}
                <Link href="https://github.com/phucttse160994" target="_blank" underline="hover" color="inherit">
                    Trọng Phúc
                </Link>
            </Typography>
        </Box>
    );
}
