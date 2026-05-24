import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import { Box, Typography } from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { ContentCard } from "@presentation/components/ui/ContentCard";
import { FormattedMessage } from "react-intl";
import { FeedbackForm } from "@presentation/components/forms/Feedback/FeedbackForm";

export const FeedbackPage = memo(() => {
    return <Fragment>
        <Seo title="MobyLab Web App | Feedback" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", display: "flex", justifyContent: "center" }}>
                <ContentCard>
                    <Typography variant="h4" sx={{ mb: 2 }}>
                        <FormattedMessage id="globals.feedback" />
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 3, color: "text.secondary" }}>
                        <FormattedMessage id="globals.feedbackIntro" />
                    </Typography>
                    <FeedbackForm />
                </ContentCard>
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
