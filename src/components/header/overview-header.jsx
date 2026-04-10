import classes from "./overview-header.module.css";

function OverviewHeader() {
  return (
    <>
      <div className={classes.header}>
        <h1>G</h1>
        <div>
          <button type="button">Login</button>
        </div>
      </div>
    </>
  );
}

export default OverviewHeader;
