import { Link } from '@inertiajs/react';
import { AlertTriangle, Building2, Compass, LayoutGrid, Landmark, Users2 } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useI18n } from '@/i18n';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { t } = useI18n();

    const mainNavItems: NavItem[] = [
        {
            title: t('navigation.dashboard'),
            href: '/dashboard',
            icon: LayoutGrid,
        },
        {
            title: t('navigation.municipalities'),
            href: '/municipios',
            icon: Landmark,
        },
        {
            title: t('navigation.suppliers'),
            href: '/fornecedores',
            icon: Users2,
        },
        {
            title: t('navigation.alerts'),
            href: '/alertas',
            icon: AlertTriangle,
        },
    ];

    const footerNavItems: NavItem[] = [
        {
            title: t('navigation.home'),
            href: '/',
            icon: Compass,
        },
        {
            title: t('navigation.civicOverview'),
            href: '/dashboard',
            icon: Building2,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="floating" className="border-none">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
