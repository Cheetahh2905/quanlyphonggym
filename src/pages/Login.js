import { useEffect, useState } from "react";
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

export default function Login() {
    const [user, setUser] = useState({
        username: "",
        password: "",
    });
    const [listUsers, setListUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(URL_USERS).then((response) => {
            setListUsers(response.data);
        });
    }, []);

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    function handleLogin() {
        if (!user.username || !user.password) {
            alert("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        const userCheck = listUsers.find(
            (item) =>
                item.username === user.username &&
                item.password === user.password
        );

        if (userCheck) {
            localStorage.setItem("user", JSON.stringify(userCheck));
            alert("Đăng nhập thành công");
            navigate("/home");
        } else {
            alert("Sai tài khoản hoặc mật khẩu");
        }
    }

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, marginTop: 10 }}>
                <Typography variant="h4" align="center" gutterBottom>
                    Đăng nhập
                </Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                    <TextField
                        label="Username"
                        name="username"
                        value={user.username}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                    />
                    <TextField
                        label="Password"
                        name="password"
                        type="password"
                        value={user.password}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleLogin}
                    >
                        Đăng nhập
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={()=> navigate("register")}
                    >
                        Đăng ký
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
