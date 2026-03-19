import ContentBox from "../components/content-box/content-box";
import Controls from "../components/controls/controls";
import Footer from "../components/footer/footer";
import GradientBackground from "../components/gradient-background/gradient-background";
import Header from "../components/header/header";
import ImagePreview from "../components/image-preview/image-preview";
import Main from "../components/main-content/main";
import Sections from "../components/sections/sections";
import Separator from "../components/separator/separator";

const Home = () => {
  return (
    <GradientBackground>
      <ContentBox>
        <Header />
        <Main>
          <Separator />
          <ImagePreview />
          <Controls />
          <Sections />
        </Main>
        <Footer />
      </ContentBox>
    </GradientBackground>
  );
};

export default Home;
