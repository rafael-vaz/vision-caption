import ContentBox from "../components/content-box/content-box";
import GradientBackground from "../components/gradient-background/gradient-background";
import NotFoundContent from "../components/not-found-content/not-found-content";
const NotFount = () => {
  return (
    <GradientBackground>
      <ContentBox>
        <NotFoundContent />
      </ContentBox>
    </GradientBackground>
  );
};

export default NotFount;
