import { Button, Card, Group, Text, Title, Select } from '@mantine/core';
import { RichTextEditor, Link } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import dayjs from 'dayjs';
import { useState } from 'react';
import Post from 'src/types/post';
import useDeletePost from '../hooks/use-delete-post';
import useUpdatePost from '../hooks/use-update-post';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';
import { PostCategory } from 'src/types/postCategory';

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
    allowEdit?: boolean
    allowDelete?: boolean
    onSave?: () => void
    onDelete?: () => void
}

const categories = [
        { label: 'General Info', value: PostCategory.GeneralInfo.toString() },
        { label: "Info" , value: PostCategory.Info.toString()},
        { label: 'FAQ', value: PostCategory.FAQ.toString() },
        { label: 'Introduction', value: PostCategory.Introduction.toString() },
        { label: 'Economy', value: PostCategory.Economy.toString() },
        { label: 'Roles', value: PostCategory.Roles.toString() },
        { label: 'Meetings', value: PostCategory.Meetings.toString() },
        { label: 'Kaffee', value: PostCategory.Kaffee.toString() },
        { label: 'Avakt', value: PostCategory.Avakt.toString() },
        { label: 'Bar', value: PostCategory.Bar.toString() },
        // blablabla
];

export default function PostEditor({ post, allowEdit, allowDelete, onSave, onDelete }: PostEditorProps) {
    const updatePost = useUpdatePost();
    const deletePost = useDeletePost();

    const editor = useEditor({
        extensions: [StarterKit, Link],
        content: post.text,
    });

    const [editable, setEditable] = useState(post ? false : true);
    const [category, setCategory] = useState<PostCategory>(post.category); 

    const showEdit = !editable && allowEdit;
    const showSave = editable;
    const showDelete = allowDelete;
    
    const handleEdit = () => {
        setEditable(true);
        editor?.chain().focus();    
    }

    const handleSave = () => {
        if(!editor) {
            return;
        }

        updatePost.mutate({
            ...post,
            text: editor.getHTML(),
            category: category 
        }, {
            onSuccess: () => {
                setEditable(false);

                if(onSave) {
                    onSave();
                }
            }
        })
    }

    const handleDelete = () => {
        deletePost.mutate(post.id, {
            onSuccess: onDelete
        })
    }

    editor?.setEditable(editable);

    return (
        <Card withBorder padding="md" >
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
                        {showEdit && <Button size="xs" variant="light" onClick={handleEdit}>Rediger</Button>}
                        {showSave && <Button onClick={handleSave}>Lagre</Button>}
                        {showDelete && <IconDeleteButton onClick={handleDelete} />}
                    </Group>
                    
                </Group>
            </Card.Section>

            <Card.Section>
                <RichTextEditor editor={editor} >
                    {editable ? <PostEditorToolbar /> : <></>}
                    <RichTextEditor.Content mih="70"/>
                </RichTextEditor>
            </Card.Section>

            {editable && (
                <Select
                    label="Kategori"
                    data={categories}
                    value={category.toString()}
                    onChange={(value) => value && setCategory(parseInt(value) as PostCategory)}
                />
            )}
        </Card>
    );
}
