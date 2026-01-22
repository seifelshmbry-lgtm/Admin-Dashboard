import React from "react";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, useTheme } from "@mui/material";
import { Transactions } from "./data";

const Row2 = () => {
    const theme = useTheme();
    
    return (
        <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Typography variant="h6" sx={{ p: 2, fontWeight: 600 }}>
                Recent Transactions
            </Typography>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>User</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600 }}>Amount</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {Transactions.map((transaction) => (
                        <TableRow
                            key={transaction.txId}
                            sx={{
                                "&:hover": {
                                    backgroundColor: theme.palette.mode === "dark" 
                                        ? "rgba(255, 255, 255, 0.05)" 
                                        : "rgba(0, 0, 0, 0.04)",
                                },
                            }}
                        >
                            <TableCell>{transaction.txId}</TableCell>
                            <TableCell>{transaction.user}</TableCell>
                            <TableCell>{transaction.date}</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 500 }}>
                                ${transaction.cost}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default Row2;
