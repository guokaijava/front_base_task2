"use client";
import { Card, Tabs, Typography } from "@arco-design/web-react"
import TabPane from "@arco-design/web-react/es/Tabs/tab-pane"

export default function Categroy() {
    return <>
        <div className="container mx-auto px-4 py-8">
            <Card title="分类文章">
                <Tabs tabPosition='left'>
                    <TabPane key='tab1' title='Tab 1'>
                        <div>
                            qqq
                        </div>
                    </TabPane>
                    <TabPane key='tab2' title='Tab 2'>
                        <Typography.Paragraph>Content of Tab Panel 2</Typography.Paragraph>
                    </TabPane>
                    <TabPane key='tab3' title='Tab 3'>
                        <Typography.Paragraph>Content of Tab Panel 3</Typography.Paragraph>
                    </TabPane>
                </Tabs>
            </Card>
        </div></>

}