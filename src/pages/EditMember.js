import { useEffect, useState } from "react";
import axios from "axios";
import { URL_MEMBERS } from "../const/URLS";
import { useNavigate, useParams } from "react-router-dom";
import {
    Box, Button, MenuItem, Select, TextField, Typography,
    FormControl, InputLabel, Stack
} from "@mui/material";

export default function EditMember() {
    const [member, setMember] = useState({
        id: "",
        name: "",
        gender: "",
        phone: "",
        email: "",
        membership: "",
        startDate: "",
        endDate: "",
        status: ""
    });

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`${URL_MEMBERS}/${id}`).then((res) => {
            setMember(res.data);
        });
    }, [id]);

    function handleChange(e) {
        const { name, value } = e.target;
        setMember((prev) => ({ ...prev, [name]: value }));
    }

    function handleEdit() {
        axios.put(`${URL_MEMBERS}/${id}`, member).then(() => {
            alert("Sửa thành viên thành công");
            navigate("/home/member-list");
        });
    }

    return (
        <Box sx={{ maxWidth: 600, mx: "auto", mt: 5 }}>
            <Typography variant="h4" gutterBottom>
                Sửa thông tin thành viên
            </Typography>

            <Stack spacing={2}>
                <TextField
                    label="ID"
                    name="id"
                    value={member.id}
                    onChange={handleChange}
                    disabled
                />

                <TextField
                    label="Họ tên"
                    name="name"
                    value={member.name}
                    onChange={handleChange}
                />

                <TextField
                    label="Giới tính"
                    name="gender"
                    value={member.gender}
                    onChange={handleChange}
                />

                <TextField
                    label="Số điện thoại"
                    name="phone"
                    value={member.phone}
                    onChange={handleChange}
                />

                <TextField
                    label="Email"
                    name="email"
                    value={member.email}
                    onChange={handleChange}
                />

                <FormControl fullWidth>
                    <InputLabel>Gói tập</InputLabel>
                    <Select
                        label="Gói tập"
                        name="membership"
                        value={member.membership}
                        onChange={handleChange}
                    >
                        <MenuItem value="Gói ngày">Gói ngày</MenuItem>
                        <MenuItem value="Gói tháng">Gói tháng</MenuItem>
                        <MenuItem value="Gói năm">Gói năm</MenuItem>
                    </Select>
                </FormControl>

                <TextField
                    label="Ngày bắt đầu"
                    type="date"
                    name="startDate"
                    value={member.startDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                />

                <TextField
                    label="Ngày kết thúc"
                    type="date"
                    name="endDate"
                    value={member.endDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                />

                <FormControl fullWidth>
                    <InputLabel>Trạng thái</InputLabel>
                    <Select
                        label="Trạng thái"
                        name="status"
                        value={member.status}
                        onChange={handleChange}
                    >
                        <MenuItem value="Đang hoạt động">Đang hoạt động</MenuItem>
                        <MenuItem value="Ngưng hoạt động">Ngưng hoạt động</MenuItem>
                    </Select>
                </FormControl>

                <Button variant="contained" color="primary" onClick={handleEdit}>
                    Lưu thay đổi
                </Button>
                <Button variant="contained" color="primary" onClick={()=>navigate('/home/member-list')}>
                    Quay lại
                </Button>
            </Stack>
        </Box>
    );
}
