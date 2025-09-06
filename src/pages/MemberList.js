import { useEffect, useState } from "react";
import axios from "axios";
import { URL_MEMBERS } from "../const/URLS";
import {
    Table, TableHead, TableRow, TableCell, TableBody,
    Paper, TableContainer, Typography, Box, Button, Stack
} from "@mui/material";
import {useNavigate} from "react-router-dom";


export default function MemberList() {
    const [members, setMembers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(URL_MEMBERS)
            .then((response) => setMembers(response.data))
            .catch((error) => console.error("Lỗi khi load member:", error));
    }, []);
    function handleDelete(id) {
        axios.delete(`${URL_MEMBERS}/${id}`).then(response => {
            setMembers((prev) => prev.filter((m) => m.id !== id));
            alert('Xóa người dùng thành công')
        })
    }

    return (
        <Box sx={{ p: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h4">
                    Danh sách thành viên
                </Typography>
                <Button variant="contained" color="primary" onClick={()=> navigate('/home/add-member')}>
                    Thêm thành viên
                </Button>
            </Stack>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Họ tên</TableCell>
                            <TableCell>Giới tính</TableCell>
                            <TableCell>Phone</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Gói tập</TableCell>
                            <TableCell>Ngày bắt đầu</TableCell>
                            <TableCell>Ngày kết thúc</TableCell>
                            <TableCell>Trạng thái</TableCell>
                            <TableCell align="center">Hành động</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {members.map((m) => (
                            <TableRow key={m.id}>
                                <TableCell>{m.id}</TableCell>
                                <TableCell>{m.name}</TableCell>
                                <TableCell>{m.gender}</TableCell>
                                <TableCell>{m.phone}</TableCell>
                                <TableCell>{m.email}</TableCell>
                                <TableCell>{m.membership}</TableCell>
                                <TableCell>{new Date(m.startDate).toLocaleDateString()}</TableCell>
                                <TableCell>{new Date(m.endDate).toLocaleDateString()}</TableCell>
                                <TableCell>{m.status}</TableCell>
                                <TableCell>
                                    <Stack direction="row" spacing={1}>
                                        <Button variant="outlined" color="primary" size="small" onClick={() => navigate(`/home/edit-member/${m.id}`)}>
                                            Sửa
                                        </Button>
                                        <Button variant="outlined" color="error" size="small" onClick={()=>handleDelete(m.id)}>
                                            Xóa
                                        </Button>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
