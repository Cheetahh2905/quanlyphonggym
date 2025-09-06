import { AppBar, Toolbar, Typography, Button, Box, Stack, Avatar, Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

export default function Header() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <AppBar position="static" sx={{ backgroundColor: "#1565c0", px: 2 }}>
            <Toolbar>
                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1, cursor: "pointer", fontWeight: 600 }}
                    onClick={() => navigate("/home")}
                >
                    🏋️‍♂️ Gym Member App
                </Typography>

                {user ? (
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Tooltip title={`Xin chào, ${user.username}`}>
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Avatar>{user.username.charAt(0).toUpperCase()}</Avatar>
                                <Typography variant="body1">
                                    👋 {user.username}
                                </Typography>
                            </Stack>
                        </Tooltip>

                        <Button
                            color="inherit"
                            startIcon={<GroupIcon />}
                            onClick={() => navigate('/home/member-list')}
                        >
                            Quản lý member
                        </Button>

                        <Button
                            color="inherit"
                            startIcon={<LogoutIcon />}
                            onClick={handleLogout}
                        >
                            Đăng xuất
                        </Button>
                    </Stack>
                ) : (
                    <Stack direction="row" spacing={2}>
                        <Button
                            color="inherit"
                            startIcon={<LoginIcon />}
                            onClick={() => navigate("/login")}
                        >
                            Đăng nhập
                        </Button>
                        <Button
                            color="inherit"
                            startIcon={<PersonAddIcon />}
                            onClick={() => navigate("/register")}
                        >
                            Đăng ký
                        </Button>
                    </Stack>
                )}
            </Toolbar>
        </AppBar>
    );
}
