import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import { Box, Typography } from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { ContentCard } from "@presentation/components/ui/ContentCard";
import { FormattedMessage } from "react-intl";
import { CapTemplateTable } from "@presentation/components/ui/Tables/CapTemplateTable/CapTemplateTable";

export const AdminTemplatesPage = memo(() => {
    return <Fragment>
        <Seo title="MobyLab Web App | Admin Cap Templates" />
        <WebsiteLayout>
            <Box sx={{ padding: "0px 50px 0px 50px", justifyItems: "center" }}>
                <ContentCard>
                    <Typography variant="h4" sx={{ mb: 2 }}>
                        <FormattedMessage id="globals.adminTemplates" />
                    </Typography>
                    <CapTemplateTable />
                </ContentCard>
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
