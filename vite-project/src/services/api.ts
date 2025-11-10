import axios from "axios";

// Экземпляр axios с базовым URL нашего бэкенда
const apiClient = axios.create({
    baseURL: "http://localhost:3000",
});

export interface Note {
    id: number;
    title: string;
    content: string;
    created_at: string;
}

// Тип для создания/обновления заметки (без id и created_at)
export type NotePayload = Omit<Note, "id" | "created_at">;

// Функции для работы с API
export const getNotes = async (): Promise<Note[]> => {
    const response = await apiClient.get("/notes");
    return response.data;
};

export const createNote = async (note: NotePayload): Promise<Note> => {
    const response = await apiClient.post("/notes", note);
    return response.data;
};

export const updateNote = async (
    id: number,
    note: NotePayload
): Promise<Note> => {
    const response = await apiClient.put(`/notes/${id}`, note);
    return response.data;
};

export const deleteNote = async (id: number): Promise<void> => {
    await apiClient.delete(`/notes/${id}`);
};
