import { useEffect, useState } from "react";
import { TextField, Stack } from "@mui/material";

interface ISearchBarProps {
    value: string;
    onChangeDebounced: (v: string) => void;
}

export default function SearchBar(props: ISearchBarProps) {
    const { value, onChangeDebounced } = props;
    const [local, setLocal] = useState(value);

    useEffect(() => setLocal(value), [value]);

    useEffect(() => {
        const t = setTimeout(() => onChangeDebounced(local), 300);
        return () => clearTimeout(t);
    }, [local, onChangeDebounced]);

    return (
        <Stack direction="row" spacing={2}>
            <TextField
                fullWidth
                label="Search movies"
                value={local}
                onChange={(e) => setLocal(e.target.value)}
            />
        </Stack>
    );
}
