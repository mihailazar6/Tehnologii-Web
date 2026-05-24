import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import { Box, Typography } from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { ContentCard } from "@presentation/components/ui/ContentCard";
import { FormattedMessage } from "react-intl";
import { PreDesignedCapTable } from "@presentation/components/ui/Tables/PreDesignedCapTable/PreDesignedCapTable";

export const AdminPreDesignedPage = memo(() => {
    return <Fragment>
        <Seo title="MobyLab Web App | Admin Pre-Designed Caps" />
        <WebsiteLayout>
            <Box sx={{ padding: "0px 50px 0px 50px", justifyItems: "center" }}>
                <ContentCard>
                    <Typography variant="h4" sx={{ mb: 2 }}>
                        <FormattedMessage id="globals.adminPreDesigned" />
                    </Typography>
                    <PreDesignedCapTable />
                </ContentCard>
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
