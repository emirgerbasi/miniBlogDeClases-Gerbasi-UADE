import { addPost, fetchPosts } from "@/reducers/posts/postsSlice";
import React, { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Alert,
	Button,
	FlatList,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

const HomeScreen = () => {
	const dispatch = useDispatch<any>();
	const { items, status } = useSelector((state: any) => state.posts);

	const [title, setTitle] = useState("");
	const [body, setBody] = useState("");

	useEffect(() => {
		dispatch(fetchPosts());
	}, [dispatch]);

	const handleAddPost = () => {
		if (!title.trim() || !body.trim()) {
			Alert.alert("Error", "Se debe completar el titulo y el contenido");
			return;
		}

		const newPost = {
			title,
			body,
			userId: 1,
		};

		dispatch(addPost(newPost));

		setTitle("");
		setBody("");
	};

	const isLoadingPosts = status === "loading-posts";
	const isSendingPost = status === "sending-post";
	const isLoading = isLoadingPosts || isSendingPost;
	const errorMessages: Record<string, string> = {
		"failed-loading-posts": "Error al cargar las publicaciones",
		"failed-sending-posts": "Error al enviar la publicación",
	};
	const isError =
		status === "failed-loading-posts" || status === "failed-sending-posts";

	return (
		<View style={styles.container}>
			{isLoading && <ActivityIndicator />}
			{isError && (
				<Text style={styles.error}>{errorMessages[status]}</Text>
			)}

			<FlatList
				data={items}
				keyExtractor={(item, index) =>
					item.id ? item.id.toString() : `local-${index}`
				}
				renderItem={({ item }) => (
					<View style={styles.card}>
						<Text style={styles.title}>{item.title}</Text>
						<Text>{item.body}</Text>
					</View>
				)}
				ListEmptyComponent={
					!isLoading &&
					((
						<Text style={styles.empty}>
							Aún no hay publicaciones.
						</Text>
					) as any)
				}
			/>

			<View style={styles.form}>
				<Text style={styles.formTitle}>Crear una nueva publicación</Text>
				<TextInput
					style={styles.input}
					placeholder="Título"
					value={title}
					onChangeText={setTitle}
				/>
				<TextInput
					style={[styles.input, styles.multiline]}
					placeholder="Contenido"
					value={body}
					onChangeText={setBody}
					multiline
				/>
				<Button
					title={isSendingPost ? "Enviando..." : "Publicar"}
					onPress={handleAddPost}
					disabled={!title.trim() || !body.trim() || isLoading}
				/>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16, paddingTop: 40 },
	header: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
	card: {
		padding: 8,
		marginBottom: 8,
		borderWidth: 1,
		borderRadius: 4,
	},
	title: { fontWeight: "bold", marginBottom: 4 },
	empty: { textAlign: "center", marginTop: 16, fontStyle: "italic" },
	form: { marginTop: 16 },
	formTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
	input: {
		borderWidth: 1,
		borderRadius: 4,
		padding: 8,
		marginBottom: 8,
	},
	multiline: {
		minHeight: 60,
		textAlignVertical: "top",
	},
	error: { color: "red", marginVertical: 8 },
});

export default HomeScreen;
