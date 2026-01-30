import { Routes, Route, NavLink } from "react-router-dom";
import { AppBar, Toolbar, Button, Container, Box } from "@mui/material";

import WatchlistPage from "./pages/WatchlistPage";
import HomePage from "./pages/HomePage";
import ComparisonsPage from "./pages/ComparisonsPage";

const App = () => {
  return (
    <Box sx={{ mx: "auto", width: "100%" }}>
      <AppBar position="static" sx={{ width: "100%" }}>
        <Toolbar sx={{ gap: 2 }}>
          <Button color="inherit" component={NavLink} to="/">
            Home
          </Button>
          <Button color="inherit" component={NavLink} to="/watchlist">
            Watchlist
          </Button>
          <Button color="inherit" component={NavLink} to="/compare">
            Comparisons
          </Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3, width: "100%" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/compare" element={<ComparisonsPage />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
