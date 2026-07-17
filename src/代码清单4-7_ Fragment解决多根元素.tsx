import { Fragment } from "react";

function MultiElement(): JSX.Element {
  return (
    <Fragment>
      <h2>标题一</h2>
      <p>段落内容</p>
      <h2>标题二</h2>
    </Fragment>
  );
}

// 简写形式：用空标签替代 Fragment
function MultiElementShorthand(): JSX.Element {
  return (
    <>
      <h2>标题一</h2>
      <p>段落内容</p>
      <h2>标题二</h2>
    </>
  );
}