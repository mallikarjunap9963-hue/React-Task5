import { WishlistProvider } from "./Context/Wiselist-Context";
import { AlertProvider } from "./Context/Alert-Context";
import { NotesProvider } from "./Context/Notes-Context";
import { PaginationProvider } from "./Context/Pagination-Context";
import { MenuProvider } from "./Context/Menu-Context";
import { FavoritesProvider } from "./Context/Favourties-Context";
import { StepperProvider } from "./Context/Stepper-Context";
import { FilterProvider } from "./Context/Fliter-Context"
import { ChatProvider } from "./Context/Chat-Context";
import { FileProvider } from "./Context/Fileupload-Context";

import Navbar from "./Components/Navbar";
import Alert from "./Components/Alert-Context ";
import Wishlist from "./Components/Alert-Context ";
import Notes from "./Components/Notes";
import Pagination from "./Components/Pagination";
import Menu from "./Components/Menu";
import Favorites from "./Components/Fovarties";
import Stepper from "./Components/Alert-Context ";
import Filter from "./Components/Filter";
import Chat from "./Components/Chat";
import FileUpload from "./Components/Fileupload";

function App() {
  return (
    <AlertProvider>
      <WishlistProvider>
        <NotesProvider>
          <PaginationProvider>
            <MenuProvider>
              <FavoritesProvider>
                <StepperProvider>
                  <FilterProvider>
                    <ChatProvider>
                      <FileProvider>

                        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

                          {/* 🔝 Navbar */}
                          

                          <div className="max-w-7xl mx-auto p-6">

                            {/* Title */}
                            <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                                React Context Dashboard
                            </h1>

                            {/* Alert */}
                            <Alert />

                            {/* Components Grid */}
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                              <Wishlist />
                              <Notes />
                              <Favorites />
                              <Menu />
                              <Stepper />
                              <Pagination />
                              <Filter />
                              <Chat />
                              <FileUpload />

                            </div>

                          </div>

                        </div>

                      </FileProvider>
                    </ChatProvider>
                  </FilterProvider>
                </StepperProvider>
              </FavoritesProvider>
            </MenuProvider>
          </PaginationProvider>
        </NotesProvider>
      </WishlistProvider>
    </AlertProvider>
  );
}

export default App;