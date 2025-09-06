import { useEffect, useState } from "react";
import axios from "axios";
import { URL_MEMBERS } from "../const/URLS";
import { useNavigate } from "react-router-dom";
import {
    Box, TextField, Typography, Button, Stack,
    MenuItem, Select, InputLabel, FormControl
} from "@mui/material";

export default function AddMember() {
    const [newMember, setNewMember] = useState({
        id: null,
        name: "",
        gender: "",
        email: '',
        phone: '',
        membership: 'Gói tháng',
        startDate: '',
        endDate: '',
        status: 'Đang hoạt động',
    });

    const navigate = useNavigate();

    function handleChange(event) {
        setNewMember({
            ...newMember,
            [event.target.name]: event.target.value
        });
    }

    function handleAdd() {
        axios.post(URL_MEMBERS, newMember).then(() => {
            alert('Thêm thành viên thành công');
            navigate('/home/member-list');
        });
    }

    return (
        <Box sx={{ maxWidth: 600, mx: "auto", p: 3 }}>
            <Typography variant="h4" mb={3}>Thêm thành viên</Typography>

            <Stack spacing={2}>
                <TextField
                    label="ID"
                    type="number"
                    name="id"
                    value={newMember.id}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Họ tên"
                    name="name"
                    value={newMember.name}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Giới tính"
                    name="gender"
                    value={newMember.gender}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Số điện thoại"
                    name="phone"
                    value={newMember.phone}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={newMember.email}
                    onChange={handleChange}
                    fullWidth
                />

                {/* GÓI TẬP */}
                <FormControl fullWidth>
                    <InputLabel id="membership-label">Gói tập</InputLabel>
                    <Select
                        labelId="membership-label"
                        name="membership"
                        value={newMember.membership}
                        label="Gói tập"
                        onChange={handleChange}
                    >
                        <MenuItem value="Gói ngày">Gói ngày</MenuItem>
                        <MenuItem value="Gói tháng">Gói tháng</MenuItem>
                        <MenuItem value="Gói năm">Gói năm</MenuItem>
                    </Select>
                </FormControl>

                <TextField
                    label="Ngày bắt đầu"
                    name="startDate"
                    type="date"
                    value={newMember.startDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                />
                <TextField
                    label="Ngày kết thúc"
                    name="endDate"
                    type="date"
                    value={newMember.endDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                />

                {/* TRẠNG THÁI */}
                <FormControl fullWidth>
                    <InputLabel id="status-label">Trạng thái</InputLabel>
                    <Select
                        labelId="status-label"
                        name="status"
                        value={newMember.status}
                        label="Trạng thái"
                        onChange={handleChange}
                    >
                        <MenuItem value="Đang hoạt động">Đang hoạt động</MenuItem>
                        <MenuItem value="Ngưng hoạt động">Ngưng hoạt động</MenuItem>
                    </Select>
                </FormControl>

                <Button variant="contained" color="primary" onClick={handleAdd}>
                    Thêm thành viên
                </Button>
                <Button variant="contained" color="primary" onClick={()=>navigate('/home/member-list')}>
                    Quay lại
                </Button>
            </Stack>
        </Box>
    );
}
