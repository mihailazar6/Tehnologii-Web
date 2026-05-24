import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import {
    Box,
    Button,
    IconButton,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Paper
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage } from "react-intl";
import { useAppDispatch, useAppSelector } from "@application/store";
import { removeFromCart, updateQuantity, clearCart } from "@application/state-slices";
import { useNavigate } from "react-router-dom";
import { AppRoute } from "routes";

export const CartPage = memo(() => {
    const items = useAppSelector(x => x.cartReducer.items);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

    return <Fragment>
        <Seo title="MobyLab Web App | Cart" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", maxWidth: 1100, mx: "auto" }}>
                <Typography variant="h4" sx={{ mb: 3 }}>
                    <FormattedMessage id="globals.cart" />
                </Typography>

                {items.length === 0 ? (
                    <Typography sx={{ py: 4, color: "text.secondary" }}>
                        <FormattedMessage id="globals.cartEmpty" />
                    </Typography>
                ) : (
                    <>
                        <TableContainer component={Paper} sx={{ mb: 3 }}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell><FormattedMessage id="globals.name" /></TableCell>
                                        <TableCell align="right"><FormattedMessage id="globals.price" /></TableCell>
                                        <TableCell align="center"><FormattedMessage id="globals.quantity" /></TableCell>
                                        <TableCell align="right"><FormattedMessage id="globals.lineTotal" /></TableCell>
                                        <TableCell />
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {items.map((item) => (
                                        <TableRow key={item.key}>
                                            <TableCell>
                                                <Stack direction="row" spacing={2} alignItems="center">
                                                    {item.imagePath && (
                                                        <img
                                                            src={item.imagePath}
                                                            alt={item.name}
                                                            style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4 }}
                                                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                                                        />
                                                    )}
                                                    <span>{item.name}</span>
                                                </Stack>
                                            </TableCell>
                                            <TableCell align="right">{item.unitPrice.toFixed(2)} RON</TableCell>
                                            <TableCell align="center">
                                                <TextField
                                                    type="number"
                                                    size="small"
                                                    value={item.quantity}
                                                    onChange={(e) => dispatch(updateQuantity({ key: item.key, quantity: parseInt(e.target.value, 10) || 1 }))}
                                                    inputProps={{ min: 1, style: { width: 60, textAlign: "center" } }}
                                                />
                                            </TableCell>
                                            <TableCell align="right">{(item.unitPrice * item.quantity).toFixed(2)} RON</TableCell>
                                            <TableCell align="right">
                                                <IconButton onClick={() => dispatch(removeFromCart(item.key))} color="error">
                                                    <DeleteIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>

                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Button onClick={() => dispatch(clearCart())} color="error">
                                <FormattedMessage id="globals.clearCart" />
                            </Button>
                            <Stack direction="row" spacing={3} alignItems="center">
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                    <FormattedMessage id="globals.total" />: {total.toFixed(2)} RON
                                </Typography>
                                <Button variant="contained" size="large" onClick={() => navigate(AppRoute.Checkout)}>
                                    <FormattedMessage id="globals.placeOrder" />
                                </Button>
                            </Stack>
                        </Stack>
                    </>
                )}
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
