import async_storage from "@react-native-async-storage/async-storage";

export async function save(key, value){
    const json_str = JSON.stringify(value)
    await async_storage.setItem(key, json_str)
}

export async function read(key, value){
    const data = await async_storage.getItem(key)
    if (data == null){
        return null
    }else {
        return JSON.parse(data)
    }
}

export async function delete_item(key, value){
    const data = await async_storage.setItem();
}
