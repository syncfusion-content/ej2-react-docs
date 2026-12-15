import * as React from "react";
import * as ReactDom from "react-dom";
import { RibbonComponent, RibbonTabsDirective, RibbonTabDirective, RibbonCollectionsDirective, RibbonCollectionDirective, RibbonGroupsDirective, RibbonGroupDirective, RibbonItemsDirective, RibbonItemDirective, RibbonItemSize, RibbonOverflowPriority } from "@syncfusion/ej2-react-ribbon";

function App() {

    const pasteOptions = [{ text: "Keep Source Formatting" }, { text: "Merge Formatting" }, { text: "Keep Text Only" }];

    const undoTip = { title: "Undo", content: "overflowPriority: Critical" };
    const redoTip = { title: "Redo", content: "overflowPriority: High" };
    const pasteTip = { title: "Paste", content: "overflowPriority: High" };
    const cutTip = { title: "Cut", content: "overflowPriority: Low" };
    const copyTip = { title: "Copy", content: "overflowPriority: OverflowFirst" };
    const boldTip = { title: "Bold", content: "overflowPriority: Critical" };
    const italicTip = { title: "Italic", content: "overflowPriority: Critical" };
    const underlineTip = { title: "Underline", content: "overflowPriority: Medium" };
    const decreaseIndentTip = { title: "Decrease Indent", content: "overflowPriority: Low" };
    const increaseIndentTip = { title: "Increase Indent", content: "overflowPriority: OverflowFirst" };
    const paragraphTip = { title: "Paragraph", content: "overflowPriority: Medium" };
    const alignLeftTip = { title: "Align Left", content: "overflowPriority: High" };
    const alignCenterTip = { title: "Align Center", content: "overflowPriority: Critical" };
    const readModeTip = { title: "Read Mode", content: "overflowPriority: Low" };
    const printLayoutTip = { title: "Print Layout", content: "overflowPriority: Medium" };
    const zoomInTip = { title: "Zoom In", content: "overflowPriority: High" };
    const zoomOutTip = { title: "Zoom Out", content: "overflowPriority: Critical" };
    const findTip = { title: "Find", content: "overflowPriority: High" };
    const replaceTip = { title: "Replace", content: "overflowPriority: Medium" };
    const selectTip = { title: "Select", content: "overflowPriority: Low" };
    const tableTip = { title: "Table", content: "overflowPriority: OverflowFirst" };
    const newCommentTip = { title: "New Comment", content: "overflowPriority: Critical" };
    const linkTip = { title: "Link", content: "overflowPriority: Medium" };

    return (
        <RibbonComponent id="ribbon" activeLayout="Simplified">
            <RibbonTabsDirective>
                <RibbonTabDirective header="Home">
                    <RibbonGroupsDirective>
                        <RibbonGroupDirective header="Undo" groupIconCss="e-icons e-undo">
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} ribbonTooltipSettings={undoTip}
                                            buttonSettings={{ iconCss: "e-icons e-undo", content: "Undo" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.High} ribbonTooltipSettings={redoTip}
                                            buttonSettings={{ iconCss: "e-icons e-redo", content: "Redo" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                        <RibbonGroupDirective header="Clipboard" groupIconCss="e-icons e-paste" enableGroupOverflow={true}>
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="SplitButton" allowedSizes={RibbonItemSize.Large} overflowPriority={RibbonOverflowPriority.High} ribbonTooltipSettings={pasteTip}
                                            splitButtonSettings={{ iconCss: "e-icons e-paste", items: pasteOptions, content: "Paste" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" allowedSizes={RibbonItemSize.Medium} overflowPriority={RibbonOverflowPriority.Low} ribbonTooltipSettings={cutTip}
                                            buttonSettings={{ iconCss: "e-icons e-cut", content: "Cut" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" allowedSizes={RibbonItemSize.Medium} overflowPriority={RibbonOverflowPriority.OverflowFirst} ribbonTooltipSettings={copyTip}
                                            buttonSettings={{ iconCss: "e-icons e-copy", content: "Copy" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                        <RibbonGroupDirective header="Font" groupIconCss="e-icons e-bold" enableGroupOverflow={true}>
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} ribbonTooltipSettings={boldTip}
                                            buttonSettings={{ iconCss: "e-icons e-bold", content: "Bold" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} ribbonTooltipSettings={italicTip}
                                            buttonSettings={{ iconCss: "e-icons e-italic", content: "Italic" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Medium} ribbonTooltipSettings={underlineTip}
                                            buttonSettings={{ iconCss: "e-icons e-underline", content: "Underline" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                        <RibbonGroupDirective header="Paragraph" groupIconCss="e-icons e-align-center">
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Low} ribbonTooltipSettings={decreaseIndentTip}
                                            buttonSettings={{ iconCss: "e-icons e-decrease-indent", content: "Decrease Indent" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.OverflowFirst} ribbonTooltipSettings={increaseIndentTip}
                                            buttonSettings={{ iconCss: "e-icons e-increase-indent", content: "Increase Indent" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Medium} ribbonTooltipSettings={paragraphTip}
                                            buttonSettings={{ iconCss: "e-icons e-paragraph", content: "Paragraph" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.High} ribbonTooltipSettings={alignLeftTip}
                                            buttonSettings={{ iconCss: "e-icons e-align-left", content: "Align Left" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} ribbonTooltipSettings={alignCenterTip}
                                            buttonSettings={{ iconCss: "e-icons e-align-center", content: "Align Center" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                        <RibbonGroupDirective header="View" groupIconCss="e-icons e-print">
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Low} ribbonTooltipSettings={readModeTip}
                                            buttonSettings={{ iconCss: "e-icons e-reading-view", content: "Read Mode" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Medium} ribbonTooltipSettings={printLayoutTip}
                                            buttonSettings={{ iconCss: "e-icons e-print", content: "Print Layout" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.High} ribbonTooltipSettings={zoomInTip}
                                            buttonSettings={{ iconCss: "e-icons e-zoom-in", content: "Zoom In" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} ribbonTooltipSettings={zoomOutTip}
                                            buttonSettings={{ iconCss: "e-icons e-zoom-out", content: "Zoom Out" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                        <RibbonGroupDirective header="Editing" groupIconCss="e-icons e-edit">
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.High} ribbonTooltipSettings={findTip}
                                            buttonSettings={{ iconCss: "e-icons e-search", content: "Find" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Medium} ribbonTooltipSettings={replaceTip}
                                            buttonSettings={{ iconCss: "e-icons e-replace", content: "Replace" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Low} ribbonTooltipSettings={selectTip}
                                            buttonSettings={{ iconCss: "e-icons e-mouse-pointer", content: "Select" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                        <RibbonGroupDirective header="Insert" groupIconCss="e-icons e-table">
                            <RibbonCollectionsDirective>
                                <RibbonCollectionDirective>
                                    <RibbonItemsDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.OverflowFirst} ribbonTooltipSettings={tableTip}
                                            buttonSettings={{ iconCss: "e-icons e-table", content: "Table" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} ribbonTooltipSettings={newCommentTip}
                                            buttonSettings={{ iconCss: "e-icons e-comment-add", content: "New Comment" }}>
                                        </RibbonItemDirective>
                                        <RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Medium} ribbonTooltipSettings={linkTip}
                                            buttonSettings={{ iconCss: "e-icons e-link", content: "Link" }}>
                                        </RibbonItemDirective>
                                    </RibbonItemsDirective>
                                </RibbonCollectionDirective>
                            </RibbonCollectionsDirective>
                        </RibbonGroupDirective>
                    </RibbonGroupsDirective>
                </RibbonTabDirective>
            </RibbonTabsDirective>
        </RibbonComponent>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById("element"));
