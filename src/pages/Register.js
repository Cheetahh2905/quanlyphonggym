import { useState } from "react";
import axios from "axios";
import { URL_USERS } from "../const/URLS";
import { useNavigate } from "react-router-dom";
import {
    Container,
    Typography,
    TextField,
    Button,
    Box,
    Paper
} from "@mui/material";

export default function Register() {
    const [newUser, setNewUser] = useState({
        username: "",
        password: "",
    });
    const navigate = useNavigate();

    function handleChange(event) {
        setNewUser({ ...newUser, [event.target.name]: event.target.value });
    }

    function handleRegister() {
        if (!newUser.username || !newUser.password) {
            alert("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        axios.post(URL_USERS, newUser).then(() => {
            alert("Đăng ký người dùng thành công");
            navigate("/");
        });
    }

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, marginTop: 10 }}>
                <Typography variant="h4" align="center" gutterBottom>
                    Đăng ký tài khoản
                </Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                    <TextField
                        label="Username"
                        name="username"
                        value={newUser.username}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                    />
                    <TextField
                        label="Password"
                        name="password"
                        type="password"
                        value={newUser.password}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleRegister}
                    >
                        Đăng ký
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
