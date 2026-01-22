import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Alert, Button, MenuItem, Snackbar, Stack } from "@mui/material";
import { useForm } from "react-hook-form";

const regEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const phoneRegExp = /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const data = [
    { value: "Admin", label: "Admin" },
    { value: "Manager", label: "Manager" },
    { value: "User", label: "User" },
];

const Form = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [open, setOpen] = React.useState(false);

    const handleClose = (event, reason) => {
        if (reason === "clickaway") return;
        setOpen(false);
    };

    const onSubmit = (data) => {
        console.log(data);
        setOpen(true);
    };

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "flex", flexDirection: "column", gap: 3 }} noValidate autoComplete="off">

            {/* Header لو عندك استوردو أو احذفه */}
            {/* <Header title="CREATE USER" subTitle="Create a New User Profile" /> */}

            <Stack direction="row" spacing={2}>
                <TextField
                    {...register("firstName", { required: true, minLength: 3 })}
                    error={Boolean(errors.firstName)}
                    helperText={errors.firstName ? "Required & min 3 chars" : null}
                    label="First Name"
                    variant="filled"
                    fullWidth
                />
                <TextField
                    {...register("lastName", { required: true, minLength: 3 })}
                    error={Boolean(errors.lastName)}
                    helperText={errors.lastName ? "Required & min 3 chars" : null}
                    label="Last Name"
                    variant="filled"
                    fullWidth
                />
            </Stack>

            <TextField
                {...register("email", { required: true, pattern: regEmail })}
                error={Boolean(errors.email)}
                helperText={errors.email ? "Invalid email" : null}
                label="Email"
                variant="filled"
            />

            <TextField
                {...register("contactNumber", { required: true, pattern: phoneRegExp })}
                error={Boolean(errors.contactNumber)}
                helperText={errors.contactNumber ? "Invalid phone number" : null}
                label="Contact Number"
                variant="filled"
            />

            <TextField label="Address 1" variant="filled" />
            <TextField label="Address 2" variant="filled" />

            <TextField
                {...register("role", { required: true })}
                select
                label="Role"
                defaultValue="User"
                variant="filled"
            >
                {data.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </TextField>

            <Box sx={{ textAlign: "right" }}>
                <Button type="submit" variant="contained" sx={{ textTransform: "capitalize" }}>
                    Create New User
                </Button>

                <Snackbar
                    anchorOrigin={{ vertical: "top", horizontal: "right" }}
                    open={open}
                    autoHideDuration={3000}
                    onClose={handleClose}
                >
                    <Alert onClose={handleClose} severity="info" sx={{ width: "100%" }}>
                        Account created successfully
                    </Alert>
                </Snackbar>
            </Box>
        </Box>
    );
};

export default Form;


