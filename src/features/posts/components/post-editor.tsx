import { ActionIcon, Button, Card, Group, Text, Title } from '@mantine/core';
import { RichTextEditor, Link } from '@mantine/tiptap';
import { IconTrash } from '@tabler/icons-react';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import dayjs from 'dayjs';
import { useState } from 'react';
import Post from 'src/types/post';

function PostEditorToolbar() {
    return (
        <RichTextEditor.Toolbar>
            <RichTextEditor.ControlsGroup>
                <RichTextEditor.Bold />
                <RichTextEditor.Italic />
                <RichTextEditor.Strikethrough />
                <RichTextEditor.ClearFormatting />
                <RichTextEditor.Code />
            </RichTextEditor.ControlsGroup>

            <RichTextEditor.ControlsGroup>
                <RichTextEditor.H1 />
                <RichTextEditor.H2 />
                <RichTextEditor.H3 />
                <RichTextEditor.H4 />
            </RichTextEditor.ControlsGroup>

            <RichTextEditor.ControlsGroup>
                <RichTextEditor.Blockquote />
                <RichTextEditor.Hr />
                <RichTextEditor.BulletList />
                <RichTextEditor.OrderedList />
            </RichTextEditor.ControlsGroup>

            <RichTextEditor.ControlsGroup>
                <RichTextEditor.Link />
                <RichTextEditor.Unlink />
            </RichTextEditor.ControlsGroup>
        </RichTextEditor.Toolbar>
    );
}

interface PostEditorProps {
    post: Post
}

export default function PostEditor({ post }: PostEditorProps) {
    const editor = useEditor({
        extensions: [StarterKit, Link],
        content: post.text,
    });

    const [editable, setEditable] = useState(post ? false : true);
    
    const onEdit = () => {
        setEditable(true);
        editor?.chain().focus();    
    }

    const onSave = () => {
        setEditable(false);
    }

    const onDelete = () => {
        
    }
    
    editor?.setEditable(editable);

    return (
        <Card withBorder padding="md" radius="md">
            <Card.Section>
                <Group justify='space-between' p="xs">
                    <Group gap="xs">
                        <Text size="sm" fw={500}>
                            {post.poster.name}
                        </Text>
                        <Text size="sm">
                            {dayjs(post.date).format('D/M/YYYY HH:mm')}
                        </Text>
                        <Title order={4}>
                            {post.title}
                        </Title>
                    </Group>

                    
                    <Group gap="xs">
                        {editable ? <Button onClick={onSave}>Lagre</Button> : <Button onClick={onEdit}>Rediger</Button>}
                        {!editable ? <ActionIcon color="red" size="lg"><IconTrash /></ActionIcon> : <></>}
                    </Group>
                    
                </Group>
            </Card.Section>

            <Card.Section>
                <RichTextEditor editor={editor}>
                    {editable ? <PostEditorToolbar /> : <></>}
                    <RichTextEditor.Content />
                </RichTextEditor>
            </Card.Section>
        </Card>
    );
}