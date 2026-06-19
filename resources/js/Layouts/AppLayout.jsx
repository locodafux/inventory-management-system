import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { can } from '@/lib/permissions';
import ThemeToggle from '@/Components/ThemeToggle';
import {
    AppBar,
    Avatar,
    Box,
    Button,
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Paper,
    Stack,
    Toolbar,
    Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import WarehouseOutlinedIcon from '@mui/icons-material/WarehouseOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import StraightenOutlinedIcon from '@mui/icons-material/StraightenOutlined';
import BrandingWatermarkOutlinedIcon from '@mui/icons-material/BrandingWatermarkOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';

const navigation = [
    { label: 'Dashboard', href: 'dashboard', permission: 'view_dashboard', icon: <DashboardOutlinedIcon fontSize="small" /> },
    { label: 'Products', href: 'products.index', permission: 'view_products', icon: <Inventory2OutlinedIcon fontSize="small" /> },
    { label: 'Inventory', href: 'inventory.index', permission: 'view_inventory', icon: <WarehouseOutlinedIcon fontSize="small" /> },
    { label: 'Adjustments', href: 'stock-adjustments.index', permission: 'adjust_inventory', icon: <TuneOutlinedIcon fontSize="small" /> },
    { label: 'Movements', href: 'inventory-movements.index', permission: 'view_inventory_movements', icon: <SwapHorizOutlinedIcon fontSize="small" /> },
    { label: 'Warehouses', href: 'warehouses.index', permission: 'view_warehouses', icon: <WarehouseOutlinedIcon fontSize="small" /> },
    { label: 'Suppliers', href: 'suppliers.index', permission: 'view_suppliers', icon: <LocalShippingOutlinedIcon fontSize="small" /> },
    { label: 'Customers', href: 'customers.index', permission: 'view_customers', icon: <GroupsOutlinedIcon fontSize="small" /> },
    { label: 'Categories', href: 'categories.index', permission: 'view_categories', icon: <CategoryOutlinedIcon fontSize="small" /> },
    { label: 'Brands', href: 'brands.index', permission: 'view_brands', icon: <BrandingWatermarkOutlinedIcon fontSize="small" /> },
    { label: 'Units', href: 'units.index', permission: 'view_units', icon: <StraightenOutlinedIcon fontSize="small" /> },
    { label: 'Users', href: 'users.index', permission: 'view_users', icon: <PersonOutlineOutlinedIcon fontSize="small" /> },
    { label: 'Audit Logs', href: 'audit-logs.index', permission: 'view_audit_logs', icon: <ReceiptLongOutlinedIcon fontSize="small" /> },
    { label: 'Settings', href: 'settings.edit', permission: 'manage_settings', icon: <SettingsOutlinedIcon fontSize="small" /> },
];

export default function AppLayout({ children }) {
    const { auth, flash } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const permissions = auth.permissions ?? [];
    const currentRole = (auth.user?.roles ?? []).map((role) => role.name).join(', ');
    const visibleNavigation = navigation.filter((item) => can(permissions, item.permission));
    const drawerWidth = 276;

    const sidebar = (
        <Box sx={{ display: 'flex', height: '100%', flexDirection: 'column', p: 2.5 }}>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 0.5, py: 0.5 }}>
                <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: '0.95rem', fontWeight: 700 }}>
                    I
                </Avatar>
                <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                        Inventory System
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Operations workspace
                    </Typography>
                </Box>
            </Stack>

            <Typography
                variant="caption"
                sx={{
                    mt: 3,
                    mb: 1.25,
                    px: 0.5,
                    color: 'text.secondary',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                }}
            >
                Navigation
            </Typography>

            <Divider sx={{ mb: 1.5 }} />

            <List disablePadding>
                {visibleNavigation.map((item) => (
                    <ListItemButton
                        key={item.href}
                        component={Link}
                        href={route(item.href)}
                        selected={route().current(item.href)}
                        onClick={() => setMenuOpen(false)}
                        sx={{
                            mb: 0.25,
                            borderRadius: 1.5,
                            px: 1.25,
                            '&.Mui-selected': {
                                bgcolor: 'action.selected',
                                color: 'primary.main',
                            },
                            '&.Mui-selected:hover': {
                                bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.24 : 0.12),
                            },
                        }}
                    >
                        <Box sx={{ mr: 1.5, color: route().current(item.href) ? 'primary.main' : 'text.secondary', display: 'inline-flex' }}>
                            {item.icon}
                        </Box>
                        <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{ fontSize: 14, fontWeight: route().current(item.href) ? 600 : 500 }}
                        />
                    </ListItemButton>
                ))}
            </List>

            <Paper
                variant="outlined"
                sx={{
                    mt: 'auto',
                    p: 1.75,
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                }}
            >
                <Typography variant="body2" fontWeight={600}>
                    {auth.user?.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {currentRole || 'Workspace access'}
                </Typography>
            </Paper>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            <Drawer
                variant="temporary"
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                ModalProps={{ keepMounted: true }}
                sx={{ display: { xs: 'block', lg: 'none' }, '& .MuiDrawer-paper': { width: drawerWidth } }}
            >
                {sidebar}
            </Drawer>

            <Drawer
                variant="permanent"
                open
                sx={{
                    display: { xs: 'none', lg: 'block' },
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
                }}
            >
                {sidebar}
            </Drawer>

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <AppBar position="sticky" color="inherit">
                    <Toolbar sx={{ px: { xs: 2, sm: 3 }, minHeight: '56px !important' }}>
                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ width: '100%', minWidth: 0, alignItems: 'center', justifyContent: 'space-between' }}
                        >
                            <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
                                <IconButton onClick={() => setMenuOpen(true)} sx={{ display: { lg: 'none' } }}>
                                    <MenuIcon />
                                </IconButton>
                                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                    Workspace
                                </Typography>
                            </Stack>

                            <Stack direction="row" spacing={0.75} alignItems="center" sx={{ flexShrink: 0 }}>
                                <ThemeToggle />
                                <Button
                                    component={Link}
                                    href={route('profile.edit')}
                                    variant="text"
                                    color="inherit"
                                    sx={{ minWidth: 'auto', px: 1.25 }}
                                >
                                    Profile
                                </Button>
                                <Button
                                    component={Link}
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    variant="text"
                                    color="error"
                                    sx={{ minWidth: 'auto', px: 1.25 }}
                                >
                                    Log Out
                                </Button>
                            </Stack>
                        </Stack>
                    </Toolbar>
                    {flash.success ? (
                        <Box sx={{ px: { xs: 2, sm: 3 }, pb: 1.5 }}>
                            <Alert severity="success">{flash.success}</Alert>
                        </Box>
                    ) : null}
                </AppBar>

                <Box component="main" sx={{ px: { xs: 2, sm: 3 }, py: 3.5 }}>
                    <Box sx={{ mx: 'auto', maxWidth: 1200 }}>{children}</Box>
                </Box>
            </Box>
        </Box>
    );
}
