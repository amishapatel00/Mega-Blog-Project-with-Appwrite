import config from "../config/config";
import { Client,ID,Databases,Storage,Query } from "appwrite";

export class Service{
          client=new Client();
          databases;
          bucket;


          constructor()
          {
                    this.client
                    .setEndpoint(config.appwriteurl)
                    .setProject(config.projectid);
                    this.databases=new Databases(this.client);
                    this.bucket=new Storage(this.client)

          }
          async createPost({title,slug,content,featuredImage,status,userId}){
                    try {
                              return await this.databases.createDocument(
                                        config.databaseid,
                                        config.collectionid,
                                        slug,
                                        {
                                                  title,
                                                  content,
                                                  featuredImage,
                                                  status,
                                                  userId,
                                        }
                              )
                              
                    } catch (error) {
                           console.log("Appwrite service :: createPost :: error",error);   
                    }
          }

          async updatePost(slug,{title,content,featuredImage,status}){
                    try {
                           return await this.databases.updateDocument(
                              config.databaseid,
                              config.collectionid,
                              slug,
                              {
                                        title,
                                        content,
                                        featuredImage,
                                        status,
                              }
                           )   
                    } catch (error) {
                         console.log("Appwrite service:: updatePost:: error",error);     
                    }
          }
          async deletePost({slug}){
                    try {
                               await this.databases.deleteDocument(
                                        config.databaseid,
                                        config.collectionid,
                                        slug,
                                       
                              )
                               return true;
                              
                    } catch (error) {
                              console.log("Appwrite Services :: deletePost :: error", error)
                              return false;
                    }

          }
          async getPost({slug}){
                    try {
                           return await this.databases.getDocument(
                              config.databaseid,
                              config.collectionid,
                              slug,
                           )   
                    } catch (error) {
                             console.log("Appwrite Service :: getPost :: error",error) 
                             return false;
                    }
          }
          async getPosts(queries=[
                    Query.equal("status","active")
          ]){
                    try {
                              return await this.databases.listDocuments(
                                        config.databaseid,
                                        config.collectionid,
                                        queries,
                              )
                              
                    } catch (error) {
                        console.log("Appwrite :: getPosts :: error",error) 
                        return false;     
                    }

          }
          async uploadFile(file){
                    try {
                              return await this.bucket.createFile(
                                        config.bucketid,
                                        ID.unique,
                                        file
                              )
                              
                    } catch (error) {
                         console.log("Appwrite :: service :: uploadFile :: error",error);
                         return false;     
                    }
          }
          async deleteFile(fileId){
              try {
                     await this.bucket.deleteFile(
                            config.bucketid,
                            fileId
                     )
                     return true;

                     
              } catch (error) {
                     console.log("Appwrite :: deleteFile :: error ",error)
                     return false;
                     
              }
          }
          getFilePreview(fileId){
              return this.bucket.getFilePreview(
                     config.bucketid,
                     fileId,
              )
          }
}


const  service=new Service();
export default service;