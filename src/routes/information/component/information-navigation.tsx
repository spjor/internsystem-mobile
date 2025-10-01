import React from "react";
import { Route } from "react-router-dom";
import ProtectedRoute from 'src/routes/protected-route';
import Priviledge from "src/types/priviledge";


const Information = React.lazy(() => import('src/routes/information/information'));
const Retningslinjer = React.lazy(() => import('src/routes/information/introduksjon'));
const GenerellInfo = React.lazy(() => import('src/routes/information/generell-info'));
const RollerInfo = React.lazy(() => import('src/routes/information/roller'));
const FAQInfo = React.lazy(() => import('src/routes/information/faq'));
const StyreInfo = React.lazy(() => import('src/routes/information/styre-møter'));
const ØkonomiInfo = React.lazy(() => import('src/routes/information/økonomi'));


export const informationRoutesConfig = [
    {
        path: "",
        component: Information,
        privilege: Priviledge.Ordinary, 
    },
    {
        path: "introduksjon",
        component: Retningslinjer,
        privilege: Priviledge.Ordinary,
    },
    {
        path: "generell-info", 
        component: GenerellInfo,
        privilege: Priviledge.Ordinary,
    },
    {
        path: "roller",
        component: RollerInfo,
        privilege: Priviledge.Ordinary,
    },
    {
        path: "faq",
        component: FAQInfo,
        privilege: Priviledge.Ordinary,
    },
    {
        path: "styre-møter",
        component: StyreInfo,
        privilege: Priviledge.SuperUser,
    },
    {
        path: "økonomi",
        component: ØkonomiInfo,
        privilege: Priviledge.SuperUser,
    }
];

export const createInformationRoutes = () => {
    return informationRoutesConfig.map((routeConfig) => {
        const { path, component: Component, privilege } = routeConfig;
        
        if (privilege === Priviledge.Ordinary) {
            return (
                <Route 
                    key={path} 
                    path={path} 
                    element={<Component />} 
                />
            );
        } else {
            return (
                <Route 
                    key={path}
                    path={path} 
                    element={
                        <ProtectedRoute allowed={privilege} redirect="/">
                            <Component />
                        </ProtectedRoute>
                    } 
                />
            );
        }
    });
};

export const getGeneralSections = () => {
    return informationRoutesConfig.filter(route => route.privilege === Priviledge.Ordinary && route.path !== "");
};

export const getStyretSections = () => {
    return informationRoutesConfig.filter(route => route.privilege === Priviledge.SuperUser);
};