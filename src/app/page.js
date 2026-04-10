import OverviewHeader from "@/components/header/overview-header";
import classes from "./page.module.css";
import OverviewMain from "@/components/main/overview-main";
import BrowseBlogs from "@/components/browse/browse-blogs";

export default function Home() {
  return (
    <>
      <header>
        <OverviewHeader />
      </header>
      <main className={classes.main}>
        <div className={classes.appTitle}>
          <div className={classes.transform}>
            <h1 className={classes.appTitleH1}>
              Game Blog
              <span id={classes.appTitleSpan}>by Fen</span>
            </h1>
          </div>
        </div>
        <OverviewMain />
        <BrowseBlogs />
      </main>
    </>
  );
}
