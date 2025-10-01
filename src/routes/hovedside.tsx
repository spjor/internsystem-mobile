import { Space, Grid } from "@mantine/core";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import PostsList from "src/features/posts/components/posts-list";
import PendingShiftRequests from "src/features/shifts/components/pending-shift-request";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

export default function ViewPosts() {
    const { getPriviledge } = useAuth();
    const canApproveShifts = getPriviledge() >= Priviledge.SuperUser;
    
     return (
        <DefaultPageLayout title="Kunngjøringer" width="100%">
            <Grid>
                <Grid.Col span={3}>
                    {canApproveShifts ? <PendingShiftRequests /> : null}
                </Grid.Col>
                
                <Grid.Col span={6}>
                    <Space />
                    <PostsList />
                </Grid.Col>
                
                <Grid.Col span={3}>
                </Grid.Col>
            </Grid>
        </DefaultPageLayout>
    );
}